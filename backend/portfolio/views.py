from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Experience, Profile, Project, SkillGroup
from .serializers import (
    ExperienceSerializer,
    ProfileSerializer,
    ProjectSerializer,
    SkillGroupSerializer,
)


class SiteView(APIView):
    """Everything the single page needs, in one request."""

    def get(self, request):
        profile = Profile.objects.first()
        return Response(
            {
                "profile": ProfileSerializer(profile).data if profile else None,
                "experience": ExperienceSerializer(
                    Experience.objects.all(), many=True
                ).data,
                "skills": SkillGroupSerializer(
                    SkillGroup.objects.all(), many=True
                ).data,
                "projects": ProjectSerializer(
                    Project.objects.all(), many=True
                ).data,
            }
        )


class ExperienceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer


class SkillGroupViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = SkillGroup.objects.all()
    serializer_class = SkillGroupSerializer


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


class ProfileView(APIView):
    def get(self, request):
        profile = Profile.objects.first()
        if profile is None:
            return Response({}, status=404)
        return Response(ProfileSerializer(profile).data)
