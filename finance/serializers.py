from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Transaction

class TransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transaction
        # Kaydedilecek ve listelenecek tüm alanlar
        fields = ['id', 'text', 'amount', 'category', 'created_at']
        
        # Bu alanlar sistem tarafından oluşturulur, kullanıcı elle değiştiremez
        read_only_fields = ['id', 'created_at']

    def validate_amount(self, value):
        """
        İsteğe bağlı: Miktarın 0 olmamasını kontrol edebilirsin.
        """
        if value == 0:
            raise serializers.ValidationError("Miktar sıfır olamaz.")
        return value


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password2 = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password2']

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({'password': 'Şifreler eşleşmiyor.'})
        return attrs

    def create(self, validated_data):
        validated_data.pop('password2')
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        return user
