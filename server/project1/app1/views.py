from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from app1.models import Employee
from app1.serializer import Employeeserializer

# Create your views here.
class Employee(ModelViewSet):
    serializer_class=Employeeserializer
    queryset=Employee.objects.all()
    