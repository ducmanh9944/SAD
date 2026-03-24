from django.db import models

class Mobile(models.Model):
    name = models.CharField(max_length=255)
    brand = models.CharField(max_length=100)
    storage = models.CharField(max_length=50)
    battery = models.CharField(max_length=50)
    price = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return self.name
