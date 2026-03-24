from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from app.models import Cart, CartItem


class Command(BaseCommand):
    help = 'Seed initial data for customer-service'

    def handle(self, *args, **kwargs):
        User.objects.update_or_create(
            username='customer',
            defaults={'email': 'customer@example.com'}
        )
        customer = User.objects.get(username='customer')
        customer.set_password('Customer@123456')
        customer.save()

        cart, _ = Cart.objects.get_or_create(user=customer)

        sample_cart_items = [
            {'product_id': 1, 'product_type': 'laptop', 'quantity': 1},
            {'product_id': 2, 'product_type': 'mobile', 'quantity': 2},
            {'product_id': 3, 'product_type': 'laptop', 'quantity': 1},
            {'product_id': 4, 'product_type': 'mobile', 'quantity': 1},
            {'product_id': 5, 'product_type': 'laptop', 'quantity': 1},
        ]

        for item in sample_cart_items:
            CartItem.objects.update_or_create(
                cart=cart,
                product_id=item['product_id'],
                product_type=item['product_type'],
                defaults={'quantity': item['quantity']}
            )

        self.stdout.write(self.style.SUCCESS('customer-service seeded successfully'))
