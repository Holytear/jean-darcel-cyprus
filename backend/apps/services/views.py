from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status


@api_view(['GET'])
def service_list(request):
    """List all services"""
    # TODO: Implement service list
    return Response({
        'message': 'Service list endpoint - to be implemented'
    }, status=status.HTTP_501_NOT_IMPLEMENTED)

