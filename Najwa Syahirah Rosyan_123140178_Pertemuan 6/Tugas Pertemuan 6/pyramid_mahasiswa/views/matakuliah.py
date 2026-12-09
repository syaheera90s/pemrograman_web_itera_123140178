from pyramid.view import view_config
from sqlalchemy.exc import IntegrityError

from ..models import Matakuliah


def _validate_positive_int(value, field_name):
    """Memvalidasi bahwa nilai adalah integer positif (> 0)."""
    if isinstance(value, bool) or not isinstance(value, int) or value <= 0:
        return f'Field {field_name} harus berupa bilangan bulat positif (> 0)'
    return None


@view_config(route_name='matakuliah_list', renderer='json')
def matakuliah_list(request):
    """GET /api/matakuliah - Menampilkan seluruh daftar mata kuliah."""
    dbsession = request.dbsession
    matakuliahs = dbsession.query(Matakuliah).order_by(Matakuliah.id).all()
    return {'matakuliahs': [mk.to_dict() for mk in matakuliahs]}


@view_config(route_name='matakuliah_detail', renderer='json')
def matakuliah_detail(request):
    """GET /api/matakuliah/{id} - Menampilkan detail mata kuliah."""
    dbsession = request.dbsession
    mk_id = request.matchdict.get('id')
    matakuliah = dbsession.query(Matakuliah).filter_by(id=mk_id).first()

    if not matakuliah:
        request.response.status = 404
        return {'error': 'Matakuliah tidak ditemukan'}

    return {'matakuliah': matakuliah.to_dict()}


@view_config(route_name='matakuliah_create', renderer='json')
def matakuliah_create(request):
    """POST /api/matakuliah - Menambahkan data mata kuliah baru."""
    try:
        json_data = request.json_body
    except ValueError:
        request.response.status = 400
        return {'error': 'Body request harus berupa JSON yang valid'}

    required_fields = ['kode_mk', 'nama_mk', 'sks', 'semester']
    for field in required_fields:
        if field not in json_data or json_data[field] is None or json_data[field] == '':
            request.response.status = 400
            return {'error': f'Field {field} wajib diisi'}

    for int_field in ['sks', 'semester']:
        err = _validate_positive_int(json_data[int_field], int_field)
        if err:
            request.response.status = 400
            return {'error': err}

    matakuliah = Matakuliah(
        kode_mk=str(json_data['kode_mk']).strip(),
        nama_mk=str(json_data['nama_mk']).strip(),
        sks=json_data['sks'],
        semester=json_data['semester'],
    )

    try:
        request.dbsession.add(matakuliah)
        request.dbsession.flush()
    except IntegrityError:
        request.dbsession.rollback()
        request.response.status = 400
        return {'error': 'Kode mata kuliah sudah terdaftar'}

    request.response.status = 201
    return {'success': True, 'matakuliah': matakuliah.to_dict()}


@view_config(route_name='matakuliah_update', renderer='json')
def matakuliah_update(request):
    """PUT /api/matakuliah/{id} - Memperbarui data mata kuliah."""
    dbsession = request.dbsession
    mk_id = request.matchdict.get('id')
    matakuliah = dbsession.query(Matakuliah).filter_by(id=mk_id).first()

    if not matakuliah:
        request.response.status = 404
        return {'error': 'Matakuliah tidak ditemukan'}

    try:
        json_data = request.json_body
    except ValueError:
        request.response.status = 400
        return {'error': 'Body request harus berupa JSON yang valid'}

    if 'kode_mk' in json_data and json_data['kode_mk']:
        matakuliah.kode_mk = str(json_data['kode_mk']).strip()
    if 'nama_mk' in json_data and json_data['nama_mk']:
        matakuliah.nama_mk = str(json_data['nama_mk']).strip()
    if 'sks' in json_data:
        err = _validate_positive_int(json_data['sks'], 'sks')
        if err:
            request.response.status = 400
            return {'error': err}
        matakuliah.sks = json_data['sks']
    if 'semester' in json_data:
        err = _validate_positive_int(json_data['semester'], 'semester')
        if err:
            request.response.status = 400
            return {'error': err}
        matakuliah.semester = json_data['semester']

    try:
        dbsession.flush()
    except IntegrityError:
        dbsession.rollback()
        request.response.status = 400
        return {'error': 'Kode mata kuliah sudah digunakan'}

    return {'success': True, 'matakuliah': matakuliah.to_dict()}


@view_config(route_name='matakuliah_delete', renderer='json')
def matakuliah_delete(request):
    """DELETE /api/matakuliah/{id} - Menghapus data mata kuliah."""
    dbsession = request.dbsession
    mk_id = request.matchdict.get('id')
    matakuliah = dbsession.query(Matakuliah).filter_by(id=mk_id).first()

    if not matakuliah:
        request.response.status = 404
        return {'error': 'Matakuliah tidak ditemukan'}

    dbsession.delete(matakuliah)
    return {'success': True, 'message': 'Matakuliah berhasil dihapus'}
