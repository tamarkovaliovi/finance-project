from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from finance.views import RegisterAPIView, UserProfileAPIView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('finance.urls')),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/register/', RegisterAPIView.as_view(), name='register'),
    path('api/users/me/', UserProfileAPIView.as_view(), name='user_profile'),
]
