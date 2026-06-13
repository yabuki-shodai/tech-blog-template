output "cloudfront_domain_name" {
  value = module.cloudfront.cloudfront_url
}

output "site_url" {
  value = "https://${module.cloudfront.cloudfront_url}"
}
