from rest_framework import serializers
from app1.models import Employee

class Employeeserializer(serializers.ModelSerializer):
    id=serializers.IntegerField(read_only=True)
    class Meta:
        model=Employee
        fields="__all__"