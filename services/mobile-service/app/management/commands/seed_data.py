from django.core.management.base import BaseCommand
from app.models import Mobile


class Command(BaseCommand):
    help = 'Seed initial data for mobile-service'

    def handle(self, *args, **kwargs):
        mobiles = [
            {'name': 'iPhone 15', 'brand': 'Apple', 'storage': '128GB', 'battery': '3349mAh', 'price': '999.00'},
            {'name': 'Galaxy S24', 'brand': 'Samsung', 'storage': '256GB', 'battery': '4000mAh', 'price': '899.00'},
            {'name': 'Pixel 9', 'brand': 'Google', 'storage': '128GB', 'battery': '4700mAh', 'price': '799.00'},
            {'name': 'Xiaomi 14', 'brand': 'Xiaomi', 'storage': '256GB', 'battery': '4610mAh', 'price': '699.00'},
            {'name': 'OnePlus 12', 'brand': 'OnePlus', 'storage': '256GB', 'battery': '5400mAh', 'price': '749.00'},
        ]

        for data in mobiles:
            Mobile.objects.update_or_create(name=data['name'], defaults=data)

        self.stdout.write(self.style.SUCCESS('mobile-service seeded successfully'))
