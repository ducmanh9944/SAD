from rest_framework import generics, permissions, status, views
from rest_framework.response import Response
from django.contrib.auth.models import User
from rest_framework_simplejwt.tokens import RefreshToken
from .models import Cart, CartItem
from .serializers import RegisterSerializer, UserSerializer, CartSerializer, CartItemSerializer
from django.db.models import Q
import requests

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer

class LoginView(views.APIView):
    def post(self, request):
        from django.contrib.auth import authenticate
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username=username, password=password)
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            })
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

class ProductSearchView(views.APIView):
    def get(self, request):
        q = request.GET.get('q', '')
        # Example: call laptop and mobile services for search
        laptops = []
        mobiles = []
        try:
            laptops = requests.get('http://laptop-service:8000/laptops/?search=' + q).json()
        except Exception:
            pass
        try:
            mobiles = requests.get('http://mobile-service:8000/mobiles/?search=' + q).json()
        except Exception:
            pass
        return Response({'laptops': laptops, 'mobiles': mobiles})

class CartAddView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        cart, _ = Cart.objects.get_or_create(user=request.user)
        product_id = request.data.get('product_id')
        product_type = request.data.get('product_type')
        quantity = int(request.data.get('quantity', 1))
        item, created = CartItem.objects.get_or_create(
            cart=cart,
            product_id=product_id,
            product_type=product_type,
            defaults={'quantity': quantity},
        )
        if not created:
            item.quantity += quantity
            item.save(update_fields=['quantity'])
        return Response(CartItemSerializer(item).data)

class CartView(generics.RetrieveAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = CartSerializer
    def get_object(self):
        return Cart.objects.get(user=self.request.user)

class CartRemoveView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request, id):
        try:
            item = CartItem.objects.get(id=id, cart__user=request.user)
            item.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except CartItem.DoesNotExist:
            return Response({'error': 'Item not found'}, status=status.HTTP_404_NOT_FOUND)


class CartUpdateView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def put(self, request, id):
        try:
            item = CartItem.objects.get(id=id, cart__user=request.user)
            quantity = int(request.data.get('quantity', item.quantity))
            if quantity < 1:
                return Response({'error': 'Quantity must be >= 1'}, status=status.HTTP_400_BAD_REQUEST)
            item.quantity = quantity
            item.save(update_fields=['quantity'])
            return Response(CartItemSerializer(item).data)
        except CartItem.DoesNotExist:
            return Response({'error': 'Item not found'}, status=status.HTTP_404_NOT_FOUND)


class CustomerStatsView(views.APIView):
    def get(self, request):
        return Response(
            {
                'total_users': User.objects.count(),
                'total_carts': Cart.objects.count(),
                'total_cart_items': CartItem.objects.count(),
            }
        )
