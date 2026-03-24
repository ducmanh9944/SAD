from rest_framework import generics, filters
from .models import Mobile
from .serializers import MobileSerializer

class MobileListView(generics.ListAPIView):
    queryset = Mobile.objects.all()
    serializer_class = MobileSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'brand', 'storage', 'battery']

class MobileDetailView(generics.RetrieveAPIView):
    queryset = Mobile.objects.all()
    serializer_class = MobileSerializer
