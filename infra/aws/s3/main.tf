resource "aws_s3_bucket" "tech_blog_bucket" {
  bucket        = var.bucket_name
  force_destroy = true
  region        = var.aws_region
}

resource "aws_s3_bucket_public_access_block" "tech_blog_bucket_public_access_block" {
  bucket = aws_s3_bucket.tech_blog_bucket.id

  block_public_acls       = true
  ignore_public_acls      = true
  block_public_policy     = false
  restrict_public_buckets = false
}

resource "aws_s3_bucket_policy" "tech_blog_bucket_policy" {
  bucket = aws_s3_bucket.tech_blog_bucket.id
  policy = data.aws_iam_policy_document.tech_blog_bucket_policy.json

  depends_on = [aws_s3_bucket_public_access_block.tech_blog_bucket_public_access_block]
}

data "aws_iam_policy_document" "tech_blog_bucket_policy" {
  statement {
    sid    = "Statement1"
    effect = "Allow"
    principals {
      type        = "*"
      identifiers = ["*"]
    }
    actions = [
      "s3:GetObject"
    ]
    resources = [
      "${aws_s3_bucket.tech_blog_bucket.arn}/*"
    ]
  }
}


resource "aws_s3_bucket_website_configuration" "tech_blog_bucket_config" {
  bucket = aws_s3_bucket.tech_blog_bucket.id

  index_document {
    suffix = "index.html"
  }

  error_document {
    key = "error.html"
  }
}


module "template_files" {
  source   = "hashicorp/dir/template"
  base_dir = "../../out"
}

resource "aws_s3_object" "bucket_object" {
  for_each     = module.template_files.files
  bucket       = aws_s3_bucket.tech_blog_bucket.id
  key          = each.key
  source       = each.value.source_path
  content_type = each.value.content_type
  etag         = filemd5(each.value.source_path)
}
