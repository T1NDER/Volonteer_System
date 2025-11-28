from django.urls import path
from django.http import JsonResponse

def core_api_root(request):
    return JsonResponse({'message': 'Core API'})

urlpatterns = [
    path('', core_api_root, name='core_api_root'),
]