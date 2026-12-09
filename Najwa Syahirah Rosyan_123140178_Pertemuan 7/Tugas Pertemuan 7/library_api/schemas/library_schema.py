from marshmallow import Schema, fields, validate


class BookSummarySchema(Schema):
    """Schema ringkas untuk menampilkan daftar buku di dalam Author."""

    id = fields.Int(dump_only=True)
    title = fields.Str(dump_only=True)
    isbn = fields.Str(dump_only=True)
    published_year = fields.Int(dump_only=True)


class AuthorSchema(Schema):
    """Schema validasi Marshmallow untuk Author."""

    id = fields.Int(dump_only=True)
    name = fields.Str(required=True, validate=validate.Length(min=2, max=120))
    email = fields.Email(required=True, validate=validate.Length(max=150))
    bio = fields.Str(allow_none=True, load_default=None)
    books = fields.List(fields.Nested(BookSummarySchema), dump_only=True)
    is_active = fields.Bool(dump_only=True)
    created_at = fields.DateTime(dump_only=True)
    updated_at = fields.DateTime(dump_only=True)


class AuthorUpdateSchema(Schema):
    """Schema validasi Marshmallow untuk pembaruan Author."""

    name = fields.Str(validate=validate.Length(min=2, max=120))
    email = fields.Email(validate=validate.Length(max=150))
    bio = fields.Str(allow_none=True)


class AuthorSummarySchema(Schema):
    """Schema ringkas untuk menampilkan informasi penulis di dalam Book."""

    id = fields.Int(dump_only=True)
    name = fields.Str(dump_only=True)
    email = fields.Email(dump_only=True)


class BookSchema(Schema):
    """Schema validasi Marshmallow untuk Book."""

    id = fields.Int(dump_only=True)
    title = fields.Str(required=True, validate=validate.Length(min=2, max=200))
    isbn = fields.Str(required=True, validate=validate.Length(min=5, max=30))
    published_year = fields.Int(required=True, validate=validate.Range(min=1000, max=2100))
    stock = fields.Int(load_default=1, validate=validate.Range(min=0))
    author_id = fields.Int(required=True)
    author = fields.Nested(AuthorSummarySchema, dump_only=True)
    is_active = fields.Bool(dump_only=True)
    created_at = fields.DateTime(dump_only=True)
    updated_at = fields.DateTime(dump_only=True)


class BookUpdateSchema(Schema):
    """Schema validasi Marshmallow untuk pembaruan Book."""

    title = fields.Str(validate=validate.Length(min=2, max=200))
    isbn = fields.Str(validate=validate.Length(min=5, max=30))
    published_year = fields.Int(validate=validate.Range(min=1000, max=2100))
    stock = fields.Int(validate=validate.Range(min=0))
    author_id = fields.Int()
