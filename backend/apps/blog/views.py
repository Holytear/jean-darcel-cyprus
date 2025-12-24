from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status


@api_view(['GET'])
def post_list(request):
    """List all blog posts"""
    # TODO: Implement blog post list
    return Response({
        'message': 'Blog post list endpoint - to be implemented'
    }, status=status.HTTP_501_NOT_IMPLEMENTED)

