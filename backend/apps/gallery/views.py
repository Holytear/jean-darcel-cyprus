from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status


@api_view(['GET'])
def photo_list(request):
    """List all photos"""
    # TODO: Implement photo list
    return Response({
        'message': 'Photo list endpoint - to be implemented'
    }, status=status.HTTP_501_NOT_IMPLEMENTED)


@api_view(['GET'])
def video_list(request):
    """List all videos"""
    # TODO: Implement video list
    return Response({
        'message': 'Video list endpoint - to be implemented'
    }, status=status.HTTP_501_NOT_IMPLEMENTED)

