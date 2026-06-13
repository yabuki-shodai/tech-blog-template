provider "aws" {
  region = var.aws_region
}

module "s3" {
  source      = "./s3"
  bucket_name = var.bucket_name
  aws_region  = var.aws_region
}

module "cloudfront" {
  source             = "./cloudfront"
  origin_domain_name = module.s3.website_endpoint
  origin_id          = module.s3.website_endpoint
}
