from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from .views import LoginUser

urlpatterns = [
    path('LoginUser',views.LoginUser.as_view(), name='LoginUser'),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)