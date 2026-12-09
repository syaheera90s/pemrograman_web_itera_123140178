from marshmallow import Schema, fields, validate


class ProductSchema(Schema):
    """Schema validasi Marshmallow untuk pembuatan dan serialisasi Product."""

    id = fields.Int(dump_only=True)
    name = fields.Str(required=True, validate=validate.Length(min=2, max=120))
    sku = fields.Str(required=True, validate=validate.Length(min=2, max=50))
    description = fields.Str(allow_none=True, load_default=None)
    price = fields.Float(required=True, validate=validate.Range(min=0))
    stock = fields.Int(load_default=0, validate=validate.Range(min=0))
    is_active = fields.Bool(dump_only=True)
    created_at = fields.DateTime(dump_only=True)
    updated_at = fields.DateTime(dump_only=True)


class ProductUpdateSchema(Schema):
    """Schema validasi Marshmallow untuk pembaruan sebagian/penuh Product."""

    name = fields.Str(validate=validate.Length(min=2, max=120))
    sku = fields.Str(validate=validate.Length(min=2, max=50))
    description = fields.Str(allow_none=True)
    price = fields.Float(validate=validate.Range(min=0))
    stock = fields.Int(validate=validate.Range(min=0))
