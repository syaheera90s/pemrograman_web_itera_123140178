from setuptools import setup, find_packages

setup(
    name="library_api",
    version="0.1.0",
    packages=find_packages(),
    include_package_data=True,
    entry_points={
        "paste.app_factory": [
            "main = library_api:main",
        ],
    },
)
