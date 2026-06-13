output "s3_url" {
  value = aws_s3_bucket.tech_blog_bucket.website_endpoint
}

output "website_endpoint" {
  value = aws_s3_bucket.tech_blog_bucket.website_endpoint
}

output "bucket_name" {
  value = aws_s3_bucket.tech_blog_bucket.id
}
