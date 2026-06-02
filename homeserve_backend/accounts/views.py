from rest_framework.views import APIView
from django.http import JsonResponse
from .models import CustomUser


class LoginUser(APIView):

    def post(self, request):

        name = request.data.get('name')
        email = request.data.get('email')
        phone = request.data.get('phone')
        password = request.data.get('password')
        location = request.data.get('location')

        if CustomUser.objects.filter(username=name).exists():
            return JsonResponse({
                "status": False,
                "message": "Username already exists"
            })

        CustomUser.objects.create(
            username=name,
            email=email,
            phone=phone,
            password=password,
            location=location
        )

        return JsonResponse({
            "status": True,
            "message": "User created successfully"
        })