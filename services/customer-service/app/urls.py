from django.urls import path
from .views import (
    RegisterView,
    LoginView,
    ProductSearchView,
    CartAddView,
    CartView,
    CartRemoveView,
    CartUpdateView,
    CustomerStatsView,
)
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('auth/register', RegisterView.as_view(), name='register'),
    path('auth/login', LoginView.as_view(), name='login'),
    path('auth/token/refresh', TokenRefreshView.as_view(), name='token_refresh'),
    path('products/search', ProductSearchView.as_view(), name='product-search'),
    path('cart/add', CartAddView.as_view(), name='cart-add'),
    path('cart/', CartView.as_view(), name='cart'),
    path('cart/remove/<int:id>', CartRemoveView.as_view(), name='cart-remove'),
    path('cart/update/<int:id>', CartUpdateView.as_view(), name='cart-update'),
    path('stats', CustomerStatsView.as_view(), name='customer-stats'),
]
