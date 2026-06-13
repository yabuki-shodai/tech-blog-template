provider "aws" {
  region = var.aws_region
}

module "s3" {
  source      = "./s3"
  bucket_name = var.bucket_name
  aws_region  = var.aws_region
}
