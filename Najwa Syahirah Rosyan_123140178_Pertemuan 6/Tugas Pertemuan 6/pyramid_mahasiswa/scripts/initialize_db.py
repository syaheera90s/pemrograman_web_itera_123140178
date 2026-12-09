import argparse
from datetime import date
import sys

from pyramid.paster import bootstrap, setup_logging
from sqlalchemy.exc import OperationalError

from .. import models


def setup_models(dbsession):
    """Tambahkan data awal (seeding) untuk tabel mahasiswa dan matakuliah."""
    if dbsession.query(models.Mahasiswa).count() == 0:
        mahasiswa_awal = [
            models.Mahasiswa(
                nim='123140178',
                nama='Najwa Syahirah Rosyan',
                jurusan='Teknik Informatika',
                tanggal_lahir=date(2005, 5, 14),
                alamat='Bandar Lampung',
            ),
            models.Mahasiswa(
                nim='123140001',
                nama='Ahmad Fadhil',
                jurusan='Teknik Informatika',
                tanggal_lahir=date(2005, 1, 20),
                alamat='Lampung Selatan',
            ),
        ]
        dbsession.add_all(mahasiswa_awal)

    if dbsession.query(models.Matakuliah).count() == 0:
        matakuliah_awal = [
            models.Matakuliah(
                kode_mk='IF2110',
                nama_mk='Pemrograman Aplikasi Web',
                sks=3,
                semester=5,
            ),
            models.Matakuliah(
                kode_mk='IF3140',
                nama_mk='Basis Data',
                sks=4,
                semester=3,
            ),
            models.Matakuliah(
                kode_mk='IF2210',
                nama_mk='Pemrograman Berorientasi Objek',
                sks=3,
                semester=4,
            ),
        ]
        dbsession.add_all(matakuliah_awal)


def parse_args(argv):
    parser = argparse.ArgumentParser()
    parser.add_argument(
        'config_uri',
        help='Configuration file, e.g., development.ini',
    )
    return parser.parse_args(argv[1:])


def main(argv=sys.argv):
    args = parse_args(argv)
    setup_logging(args.config_uri)
    env = bootstrap(args.config_uri)

    try:
        with env['request'].tm:
            dbsession = env['request'].dbsession
            setup_models(dbsession)
        print('Seeding database berhasil.')
    except OperationalError:
        print(
            '''
Pyramid is having a problem using your SQL database.  The problem
might be caused by one of the following things:

1.  You may need to initialize your database tables with `alembic`.
    Check your README.md for description and try to run it.

2.  Your database server may not be running.  Check that the
    database server referred to by the "sqlalchemy.url" setting in
    your "development.ini" file is running.
            '''
        )
    finally:
        env['closer']()
