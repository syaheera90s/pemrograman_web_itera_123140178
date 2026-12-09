from pyramid.events import NewResponse


def add_cors_headers(event):
    response = event.response
    response.headers.update(
        {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type, Authorization",
        }
    )


def includeme(config):
    config.add_subscriber(add_cors_headers, NewResponse)
