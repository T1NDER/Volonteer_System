from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404
from django.db.models import Q
from .models import Event, Application
from .serializers import EventSerializer, ApplicationSerializer, ApplicationCreateSerializer

class EventViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = EventSerializer
    pagination_class = None

    def list(self, request, *args, **kwargs):
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)

    def get_queryset(self):
        user = self.request.user
        if hasattr(user, 'role') and user.role == 'coordinator':
            # Координатор видит только свои мероприятия
            return Event.objects.filter(coordinator=user)
        else:
            # Волонтеры видят все мероприятия
            return Event.objects.all()

    def perform_create(self, serializer):
        # При создании автоматически назначаем координатора
        if hasattr(self.request.user, 'role') and self.request.user.role == 'coordinator':
            serializer.save(coordinator=self.request.user)
        else:
            raise PermissionError("Только координатор может создавать мероприятия")

    def perform_update(self, serializer):
        event = self.get_object()
        if event.coordinator != self.request.user:
            raise PermissionError("Вы можете редактировать только свои мероприятия")
        serializer.save()

    def perform_destroy(self, instance):
        if instance.coordinator != self.request.user:
            raise PermissionError("Вы можете удалять только свои мероприятия")
        instance.delete()

    @action(detail=False, methods=['get'])
    def search(self, request):
        query = request.query_params.get('q', '')
        date_from = request.query_params.get('date_from')
        date_to = request.query_params.get('date_to')
        skills = request.query_params.get('skills', '')

        queryset = Event.objects.all() if not hasattr(request.user, 'role') or request.user.role != 'coordinator' else Event.objects.filter(coordinator=request.user)

        if query:
            queryset = queryset.filter(name__icontains=query)

        if date_from:
            queryset = queryset.filter(date__gte=date_from)

        if date_to:
            queryset = queryset.filter(date__lte=date_to)

        if skills:
            skill_list = [s.strip() for s in skills.split(',') if s.strip()]
            if skill_list:
                from django.db.models import Q as DjangoQ
                q = DjangoQ()
                for skill in skill_list:
                    q |= DjangoQ(required_skills__contains=[skill])
                queryset = queryset.filter(q)

        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def applications(self, request, pk=None):
        """Просмотр заявок на конкретное мероприятие (только для координатора)"""
        event = self.get_object()
        if event.coordinator != request.user:
            return Response({"error": "Доступ запрещен"}, status=status.HTTP_403_FORBIDDEN)
        
        applications = Application.objects.filter(event=event)
        serializer = ApplicationSerializer(applications, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def set_application_status(self, request, pk=None):
        """Установка статуса заявки (approve/reject)"""
        event = self.get_object()
        if event.coordinator != request.user:
            return Response({"error": "Доступ запрещен"}, status=status.HTTP_403_FORBIDDEN)
        
        application_id = request.data.get('application_id')
        status_value = request.data.get('status')

        if status_value not in ['approved', 'rejected']:
            return Response({"error": "Некорректный статус"}, status=status.HTTP_400_BAD_REQUEST)

        application = get_object_or_404(Application, id=application_id, event=event)
        application.status = status_value
        application.save()

        return Response(ApplicationSerializer(application).data)

    @action(detail=True, methods=['post'])
    def mark_attendance(self, request, pk=None):
        """Отметка присутствия волонтера"""
        event = self.get_object()
        if event.coordinator != request.user:
            return Response({"error": "Доступ запрещен"}, status=status.HTTP_403_FORBIDDEN)
        
        application_id = request.data.get('application_id')
        application = get_object_or_404(Application, id=application_id, event=event)
        application.attendance = True
        application.save()

        return Response(ApplicationSerializer(application).data)


class ApplicationViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = ApplicationSerializer

    def get_queryset(self):
        return Application.objects.filter(user=self.request.user)

    @action(detail=False, methods=['post'])
    def apply(self, request):
        serializer = ApplicationCreateSerializer(data=request.data, context={'request': request})
        serializer.is_valid(raise_exception=True)
        application = serializer.save()
        return Response(ApplicationSerializer(application).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['post'])
    def cancel(self, request, pk=None):
        try:
            application = Application.objects.get(pk=pk, user=request.user)
        except Application.DoesNotExist:
            return Response({"error": "Заявка не найдена"}, status=status.HTTP_404_NOT_FOUND)

        from datetime import datetime
        now = datetime.now().date()
        if application.event.date <= now:
            return Response({"error": "Нельзя отменить заявку на начавшееся мероприятие"}, status=status.HTTP_400_BAD_REQUEST)

        application.delete()
        return Response({"message": "Заявка отменена"}, status=status.HTTP_200_OK)