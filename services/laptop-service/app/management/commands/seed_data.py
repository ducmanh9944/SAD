from django.core.management.base import BaseCommand
from app.models import Laptop


class Command(BaseCommand):
    help = 'Seed initial data for laptop-service'

    def handle(self, *args, **kwargs):
        laptops = [
            {'name': 'ThinkPad X1 Carbon', 'brand': 'Lenovo', 'cpu': 'Intel Core i7', 'ram': '16GB', 'price': '1499.00'},
            {'name': 'MacBook Pro 14', 'brand': 'Apple', 'cpu': 'Apple M3 Pro', 'ram': '18GB', 'price': '1999.00'},
            {'name': 'Dell XPS 13', 'brand': 'Dell', 'cpu': 'Intel Core i7', 'ram': '16GB', 'price': '1399.00'},
            {'name': 'ROG Zephyrus G14', 'brand': 'ASUS', 'cpu': 'AMD Ryzen 9', 'ram': '32GB', 'price': '1799.00'},
            {'name': 'HP Spectre x360', 'brand': 'HP', 'cpu': 'Intel Core i7', 'ram': '16GB', 'price': '1299.00'},
        ]

        for data in laptops:
            Laptop.objects.update_or_create(name=data['name'], defaults=data)

        self.stdout.write(self.style.SUCCESS('laptop-service seeded successfully'))
