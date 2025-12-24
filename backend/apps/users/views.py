from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    """User registration endpoint"""
    # TODO: Implement user registration
    return Response({
        'message': 'Registration endpoint - to be implemented'
    }, status=status.HTTP_501_NOT_IMPLEMENTED)


@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    """User login endpoint"""
    # TODO: Implement user login
    return Response({
        'message': 'Login endpoint - to be implemented'
    }, status=status.HTTP_501_NOT_IMPLEMENTED)

