from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status


@api_view(['GET'])
def appointment_list(request):
    """List all appointments"""
    # TODO: Implement appointment list
    return Response({
        'message': 'Appointment list endpoint - to be implemented'
    }, status=status.HTTP_501_NOT_IMPLEMENTED)


@api_view(['POST'])
@permission_classes([AllowAny])
def appointment_create(request):
    """Create new appointment"""
    # TODO: Implement appointment creation
    return Response({
        'message': 'Appointment create endpoint - to be implemented'
    }, status=status.HTTP_501_NOT_IMPLEMENTED)

