from marshmallow import ValidationError
from pyramid.response import Response
from pyramid.view import view_config

from ..schemas import ProductSchema, ProductUpdateSchema
from ..services import ProductService

product_schema = ProductSchema()
products_schema = ProductSchema(many=True)
product_update_schema = ProductUpdateSchema()


@view_config(route_name="health", request_method="GET", renderer="json")
def health_check(request):
    return {"status": "ok", "service": "ProductsAPI"}


@view_config(route_name="products", request_method="OPTIONS")
@view_config(route_name="product_detail", request_method="OPTIONS")
def options_handler(request):
    return Response(status=204)


@view_config(route_name="products", request_method="GET", renderer="json")
def list_products(request):
    search = request.params.get("search")
    products = ProductService.list_products(request.dbsession, search=search)
    return {"data": products_schema.dump(products)}


@view_config(route_name="products", request_method="POST", renderer="json")
def create_product(request):
    try:
        payload = request.json_body
        data = product_schema.load(payload)
        product = ProductService.create_product(request.dbsession, data)
        request.response.status = 201
        return {"message": "Produk berhasil dibuat", "data": product_schema.dump(product)}
    except ValidationError as err:
        request.response.status = 400
        return {"error": "Validasi gagal", "details": err.messages}
    except ValueError as err:
        request.response.status = 409
        return {"error": str(err)}
    except Exception:
        request.response.status = 400
        return {"error": "Payload JSON tidak valid"}


@view_config(route_name="product_detail", request_method="GET", renderer="json")
def get_product(request):
    product_id = int(request.matchdict["id"])
    product = ProductService.get_product(request.dbsession, product_id)
    if not product:
        request.response.status = 404
        return {"error": "Produk tidak ditemukan"}
    return {"data": product_schema.dump(product)}


@view_config(route_name="product_detail", request_method="PUT", renderer="json")
@view_config(route_name="product_detail", request_method="PATCH", renderer="json")
def update_product(request):
    product_id = int(request.matchdict["id"])
    product = ProductService.get_product(request.dbsession, product_id)
    if not product:
        request.response.status = 404
        return {"error": "Produk tidak ditemukan"}
    try:
        payload = request.json_body
        data = product_update_schema.load(payload)
        updated = ProductService.update_product(request.dbsession, product, data)
        return {"message": "Produk berhasil diperbarui", "data": product_schema.dump(updated)}
    except ValidationError as err:
        request.response.status = 400
        return {"error": "Validasi gagal", "details": err.messages}
    except ValueError as err:
        request.response.status = 409
        return {"error": str(err)}


@view_config(route_name="product_detail", request_method="DELETE", renderer="json")
def delete_product(request):
    product_id = int(request.matchdict["id"])
    product = ProductService.get_product(request.dbsession, product_id)
    if not product:
        request.response.status = 404
        return {"error": "Produk tidak ditemukan"}
    ProductService.soft_delete_product(request.dbsession, product)
    return {"message": "Produk berhasil dihapus"}
