from rest_framework import serializers
from .models import Event, Application
from apps.users.serializers import UserSerializer

class EventSerializer(serializers.ModelSerializer):
    coordinator = UserSerializer(read_only=True)

    class Meta:
        model = Event
        fields = '__all__'

class ApplicationSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    event = EventSerializer(read_only=True)

    class Meta:
        model = Application
        fields = '__all__'

class ApplicationCreateSerializer(serializers.Serializer):
    event_id = serializers.IntegerField(required=True)

    def validate_event_id(self, value):
        from .models import Event
        try:
            event = Event.objects.get(id=value)
        except Event.DoesNotExist:
            raise serializers.ValidationError("Мероприятие не найдено")
        return event

    def create(self, validated_data):
        user = self.context['request'].user
        event = validated_data['event_id']

        from datetime import date
        if event.date < date.today():
            raise serializers.ValidationError("Нельзя подать заявку на прошедшее мероприятие")

        from .models import Application
        if Application.objects.filter(user=user, event=event).exists():
            raise serializers.ValidationError("Вы уже подали заявку на это мероприятие")

        application = Application.objects.create(
            user=user,
            event=event,
            status='pending'
        )
        return application