from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import (
    ExperienceViewSet,
    ProfileView,
    ProjectViewSet,
    SiteView,
    SkillGroupViewSet,
)

router = DefaultRouter()
router.register("experience", ExperienceViewSet, basename="experience")
router.register("skills", SkillGroupViewSet, basename="skills")
router.register("projects", ProjectViewSet, basename="projects")

urlpatterns = [
    path("site/", SiteView.as_view(), name="site"),
    path("profile/", ProfileView.as_view(), name="profile"),
] + router.urls
