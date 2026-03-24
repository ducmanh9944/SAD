from django.urls import path
from .views import LaptopListView, LaptopDetailView

urlpatterns = [
    path('laptops/', LaptopListView.as_view(), name='laptop-list'),
    path('laptops/<int:pk>', LaptopDetailView.as_view(), name='laptop-detail'),
]
