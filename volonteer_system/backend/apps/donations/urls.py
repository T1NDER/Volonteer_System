from django.urls import path
from django.http import JsonResponse

def donations_api_root(request):
    return JsonResponse({'message': 'Donations API'})

urlpatterns = [
    path('', donations_api_root, name='donations_api_root'),
]