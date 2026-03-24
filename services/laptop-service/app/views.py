from rest_framework import generics, filters
from .models import Laptop
from .serializers import LaptopSerializer

class LaptopListView(generics.ListAPIView):
    queryset = Laptop.objects.all()
    serializer_class = LaptopSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'brand', 'cpu', 'ram']

class LaptopDetailView(generics.RetrieveAPIView):
    queryset = Laptop.objects.all()
    serializer_class = LaptopSerializer
