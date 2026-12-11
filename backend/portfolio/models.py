from django.db import models


class Profile(models.Model):
    """The single profile record rendered by the hero section."""

    name = models.CharField(max_length=120)
    headline = models.CharField(max_length=160)
    summary = models.TextField()
    location = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=40, blank=True)
    github_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)
    facebook_url = models.URLField(blank=True)
    youtube_url = models.URLField(blank=True)
    cv_path = models.CharField(max_length=200, default="muhammed-ibrahim-cv.pdf")
    stack = models.TextField(blank=True, help_text="Comma separated list of technologies")

    class Meta:
        verbose_name_plural = "profile"

    def __str__(self):
        return self.name


class Experience(models.Model):
    role = models.CharField(max_length=120)
    company = models.CharField(max_length=120)
    place = models.CharField(max_length=80, blank=True)
    period = models.CharField(max_length=80)
    description = models.TextField()
    icon = models.CharField(max_length=40, default="briefcase")
    position = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["position", "id"]

    def __str__(self):
        return f"{self.role} at {self.company}"


class SkillGroup(models.Model):
    title = models.CharField(max_length=120)
    detail = models.TextField()
    icon = models.CharField(max_length=40, default="code")
    position = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["position", "id"]

    def __str__(self):
        return self.title


class Project(models.Model):
    title = models.CharField(max_length=120)
    category = models.CharField(max_length=160)
    description = models.TextField()
    url = models.URLField()
    tags = models.CharField(max_length=200, blank=True)
    icon = models.CharField(max_length=40, default="code")
    position = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["position", "id"]

    def __str__(self):
        return self.title
