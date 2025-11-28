from django.db import models
from apps.users.models import CustomUser
from apps.events.models import Event

class Report(models.Model):
    REPORT_TYPES = [
        ('financial', 'Финансовый отчёт'),
        ('operational', 'Операционный отчёт'),
        ('environmental', 'Экологический отчёт'),
        ('regional', 'Региональный отчёт'),
    ]

    title = models.CharField("Заголовок", max_length=255)
    report_type = models.CharField("Тип отчёта", max_length=20, choices=REPORT_TYPES)
    published_date = models.DateField("Дата публикации")
    summary = models.TextField("Краткое описание")
    file = models.FileField("Файл PDF", upload_to='reports/', null=True, blank=True)
    
    year = models.PositiveIntegerField("Год", help_text="Год отчёта (например, 2024)")
    region = models.CharField("Регион", max_length=100, blank=True, help_text="Для региональных отчётов")

    # === НОВЫЕ ПОЛЯ ===
    event = models.OneToOneField(
        Event,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='report'
    )
    coordinator = models.ForeignKey(
        CustomUser,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='reports'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

    class Meta:
        verbose_name = "Отчёт"
        verbose_name_plural = "Отчёты"
        ordering = ['-published_date']