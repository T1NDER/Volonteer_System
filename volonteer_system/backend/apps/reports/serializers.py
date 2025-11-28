from rest_framework import serializers
from .models import Report
from apps.events.serializers import EventSerializer
from apps.users.serializers import UserSerializer

class ReportSerializer(serializers.ModelSerializer):
    date = serializers.SerializerMethodField()
    file_size = serializers.SerializerMethodField()
    event = EventSerializer(read_only=True)
    coordinator = UserSerializer(read_only=True)

    class Meta:
        model = Report
        fields = [
            'id', 'title', 'report_type', 'date', 'summary',
            'file', 'file_size', 'year', 'region', 'event', 'coordinator'
        ]

    def get_date(self, obj):
        return obj.published_date.strftime('%d.%m.%Y')

    def get_file_size(self, obj):
        if obj.file and obj.file.size:
            size_kb = obj.file.size / 1024
            if size_kb > 1024:
                return f"{size_kb / 1024:.1f} МБ"
            return f"{size_kb:.0f} КБ"
        return "0 МБ"