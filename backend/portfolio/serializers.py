from rest_framework import serializers

from .models import Experience, Profile, Project, SkillGroup


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = [
            "name",
            "headline",
            "summary",
            "location",
            "email",
            "phone",
            "github_url",
            "linkedin_url",
            "facebook_url",
            "youtube_url",
            "cv_path",
            "stack",
        ]


class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = ["id", "role", "company", "place", "period", "description", "icon"]


class SkillGroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = SkillGroup
        fields = ["id", "title", "detail", "icon"]


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = ["id", "title", "category", "description", "url", "tags", "icon"]
