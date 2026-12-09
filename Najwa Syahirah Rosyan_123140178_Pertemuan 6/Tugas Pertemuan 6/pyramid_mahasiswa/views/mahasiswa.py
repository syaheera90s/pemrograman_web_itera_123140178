from datetime import datetime
from pyramid.response import Response
from pyramid.view import view_config
from sqlalchemy.exc import IntegrityError

from ..models import Mahasiswa


@view_config(route_name='mahasiswa_list', renderer='json')
def mahasiswa_list(request):
    """GET /api/mahasiswa - Menampilkan seluruh daftar mahasiswa."""
    dbsession = request.dbsession
    mahasiswas = dbsession.query(Mahasiswa).order_by(Mahasiswa.id).all()
    return {'mahasiswas': [m.to_dict() for m in mahasiswas]}


@view_config(route_name='mahasiswa_detail', renderer='json')
def mahasiswa_detail(request):
    """GET /api/mahasiswa/{id} - Menampilkan detail mahasiswa."""
    dbsession = request.dbsession
    mhs_id = request.matchdict.get('id')
    mahasiswa = dbsession.query(Mahasiswa).filter_by(id=mhs_id).first()

    if not mahasiswa:
        request.response.status = 404
        return {'error': 'Mahasiswa tidak ditemukan'}

    return {'mahasiswa': mahasiswa.to_dict()}


@view_config(route_name='mahasiswa_create', renderer='json')
def mahasiswa_create(request):
    """POST /api/mahasiswa - Menambahkan data mahasiswa baru."""
    try:
        json_data = request.json_body
    except ValueError:
        request.response.status = 400
        return {'error': 'Body request harus berupa JSON yang valid'}

    required_fields = ['nim', 'nama', 'jurusan']
    for field in required_fields:
        if not json_data.get(field):
            request.response.status = 400
            return {'error': f'Field {field} wajib diisi'}

    tanggal_lahir = None
    if json_data.get('tanggal_lahir'):
        try:
            tanggal_lahir = datetime.strptime(
                json_data['tanggal_lahir'], '%Y-%m-%d'
            ).date()
        except ValueError:
            request.response.status = 400
            return {'error': 'Format tanggal_lahir harus YYYY-MM-DD'}

    mahasiswa = Mahasiswa(
        nim=json_data['nim'],
        nama=json_data['nama'],
        jurusan=json_data['jurusan'],
        tanggal_lahir=tanggal_lahir,
        alamat=json_data.get('alamat'),
    )

    try:
        request.dbsession.add(mahasiswa)
        request.dbsession.flush()
    except IntegrityError:
        request.dbsession.rollback()
        request.response.status = 400
        return {'error': 'NIM sudah terdaftar'}

    request.response.status = 201
    return {'success': True, 'mahasiswa': mahasiswa.to_dict()}


@view_config(route_name='mahasiswa_update', renderer='json')
def mahasiswa_update(request):
    """PUT /api/mahasiswa/{id} - Memperbarui data mahasiswa."""
    dbsession = request.dbsession
    mhs_id = request.matchdict.get('id')
    mahasiswa = dbsession.query(Mahasiswa).filter_by(id=mhs_id).first()

    if not mahasiswa:
        request.response.status = 404
        return {'error': 'Mahasiswa tidak ditemukan'}

    try:
        json_data = request.json_body
    except ValueError:
        request.response.status = 400
        return {'error': 'Body request harus berupa JSON yang valid'}

    if 'nim' in json_data:
        mahasiswa.nim = json_data['nim']
    if 'nama' in json_data:
        mahasiswa.nama = json_data['nama']
    if 'jurusan' in json_data:
        mahasiswa.jurusan = json_data['jurusan']
    if 'alamat' in json_data:
        mahasiswa.alamat = json_data['alamat']
    if 'tanggal_lahir' in json_data:
        if json_data['tanggal_lahir']:
            try:
                mahasiswa.tanggal_lahir = datetime.strptime(
                    json_data['tanggal_lahir'], '%Y-%m-%d'
                ).date()
            except ValueError:
                request.response.status = 400
                return {'error': 'Format tanggal_lahir harus YYYY-MM-DD'}
        else:
            mahasiswa.tanggal_lahir = None

    try:
        dbsession.flush()
    except IntegrityError:
        dbsession.rollback()
        request.response.status = 400
        return {'error': 'NIM sudah digunakan mahasiswa lain'}

    return {'success': True, 'mahasiswa': mahasiswa.to_dict()}


@view_config(route_name='mahasiswa_delete', renderer='json')
def mahasiswa_delete(request):
    """DELETE /api/mahasiswa/{id} - Menghapus data mahasiswa."""
    dbsession = request.dbsession
    mhs_id = request.matchdict.get('id')
    mahasiswa = dbsession.query(Mahasiswa).filter_by(id=mhs_id).first()

    if not mahasiswa:
        request.response.status = 404
        return {'error': 'Mahasiswa tidak ditemukan'}

    dbsession.delete(mahasiswa)
    return {'success': True, 'message': 'Mahasiswa berhasil dihapus'}
