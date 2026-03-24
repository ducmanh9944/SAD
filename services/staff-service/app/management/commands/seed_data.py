from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from app.models import Item


class Command(BaseCommand):
    help = 'Seed initial data for staff-service'

    def handle(self, *args, **kwargs):
        User.objects.update_or_create(
            username='staff',
            defaults={'email': 'staff@example.com', 'is_staff': True, 'is_superuser': True}
        )
        staff_user = User.objects.get(username='staff')
        staff_user.set_password('Staff@123456')
        staff_user.save()

        sample_items = [
            {'name': 'Office Laptop Stand', 'description': 'Aluminum adjustable stand', 'price': '49.99', 'quantity': 20},
            {'name': 'Wireless Mouse', 'description': 'Ergonomic Bluetooth mouse', 'price': '29.99', 'quantity': 50},
            {'name': 'Mechanical Keyboard', 'description': 'Blue switch RGB keyboard', 'price': '89.00', 'quantity': 30},
            {'name': '27-inch Monitor', 'description': '2K IPS panel monitor', 'price': '219.00', 'quantity': 15},
            {'name': 'USB-C Dock', 'description': '8-in-1 docking station', 'price': '79.50', 'quantity': 25},
        ]

        for data in sample_items:
            Item.objects.update_or_create(name=data['name'], defaults=data)

        self.stdout.write(self.style.SUCCESS('staff-service seeded successfully'))
