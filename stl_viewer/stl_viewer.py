# Copyright (C) 2020-2026 Robbo <https://robbo.ru>
# SPDX-License-Identifier: AGPL-3.0-only
# Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
"""
STL viewer XBlock.

The learner opens a 3D model in STL format from their own computer and turns it
on the course page. The file stays in the learner's browser: the block stores
nothing but its name, and the course team never sees the model.

The learner view is a prebuilt React bundle (react/student_view, built into
public/ by scripts/build-frontend.sh). The Studio editor is the standard
settings form of StudioEditableXBlockMixin.
"""

from web_fragments.fragment import Fragment
from xblock.core import XBlock
from xblock.fields import Scope, String
from xblock.utils.studio_editable import StudioEditableXBlockMixin


def _(text):
    """Mark a string for translation; it is translated when rendered."""
    return text


# Context of the learner view strings in the translation catalog, so short
# words like «Color» or «Settings» do not clash with the same msgid elsewhere.
TEXTS_CONTEXT = 'stl viewer'

# Learner view strings. Keys match react/student_view/src/texts.js.
TEXTS = {
    'dropTitle': 'Drop an STL file here or click to choose one',
    'dropHint': 'The model opens only in your browser and is not uploaded to the course.',
    'opening': 'Opening the model…',
    'openError': 'Could not open this file. Choose a 3D model in STL format.',
    'viewerLabel': '3D model. Drag to turn it, scroll to zoom.',
    'settings': 'Settings',
    'hideSettings': 'Hide settings',
    'otherFile': 'Choose another file',
    'light': 'Light',
    'color': 'Color',
    'glow': 'Glow',
    'roughness': 'Roughness',
    'metalness': 'Metalness',
    'wireframe': 'Wireframe',
}


@XBlock.needs('i18n')
class StlViewerXBlock(StudioEditableXBlockMixin, XBlock):
    """
    Lets a learner open their own STL file and look at it in 3D.
    """

    display_name = String(
        display_name=_('Display Name'),
        help=_('The name of this component in the course editor.'),
        default=_('STL model viewer'),
        scope=Scope.settings,
    )

    editable_fields = ('display_name',)

    def texts(self):
        """Learner view strings in the current language."""
        i18n = self.runtime.service(self, 'i18n')
        return {key: i18n.pgettext(TEXTS_CONTEXT, text) for key, text in TEXTS.items()}

    def student_view(self, context=None):
        """
        The learner view; Studio shows it as the component preview too.

        The bundle is served as a static file, not inlined: it is ~1 MB and the
        browser caches it. With several blocks in a unit the runtime loads it once.
        """
        frag = Fragment('<div class="robbo-stl"></div>')
        frag.add_css_url(self.runtime.local_resource_url(self, 'public/stl-viewer.css'))
        frag.add_javascript_url(self.runtime.local_resource_url(self, 'public/stl-viewer.js'))
        frag.initialize_js('StlViewerXBlock', {'texts': self.texts()})
        return frag

    @staticmethod
    def workbench_scenarios():
        """Scenarios for the XBlock workbench."""
        return [
            ('StlViewerXBlock', '<stl_viewer/>'),
            ('Multiple StlViewerXBlock', '<vertical_demo><stl_viewer/><stl_viewer/></vertical_demo>'),
        ]
