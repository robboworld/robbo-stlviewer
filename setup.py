# Copyright (C) 2020-2026 Robbo <https://robbo.ru>
# SPDX-License-Identifier: AGPL-3.0-only
# Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
"""Setup for the Robbo STL viewer XBlock."""

import os

from setuptools import setup


def package_data(pkg, roots):
    """All files under each of `roots` in `pkg`, as package data."""
    data = []
    for root in roots:
        for dirname, _, files in os.walk(os.path.join(pkg, root)):
            for fname in files:
                data.append(os.path.relpath(os.path.join(dirname, fname), pkg))
    return {pkg: data}


setup(
    name='stl_viewer-xblock',
    version='0.2.0',
    description='Robbo XBlock: the learner opens their own STL file and turns the 3D model on the course page',
    license='AGPL-3.0-only',
    url='https://robbo.ru',
    packages=['stl_viewer'],
    python_requires='>=3.8',
    install_requires=[
        'XBlock>=2.0',  # xblock.utils.studio_editable
        'web-fragments',
    ],
    entry_points={
        'xblock.v1': [
            'stl_viewer = stl_viewer:StlViewerXBlock',
        ]
    },
    package_data=package_data('stl_viewer', ['public']),
)
