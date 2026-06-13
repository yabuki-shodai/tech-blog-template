output "s3_url" {
  value = aws_s3_bucket.tech_blog_bucket.website_endpoint
}
