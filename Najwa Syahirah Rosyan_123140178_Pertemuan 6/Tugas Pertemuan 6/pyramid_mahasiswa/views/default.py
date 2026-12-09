from pyramid.view import view_config


@view_config(route_name='home', renderer='json')
def home_view(request):
    """Endpoint root untuk mengecek status API."""
    return {
        'status': 'success',
        'message': 'Pyramid RESTful API Mahasiswa & Matakuliah aktif',
        'endpoints': {
            'mahasiswa': '/api/mahasiswa',
            'matakuliah': '/api/matakuliah',
        },
    }
