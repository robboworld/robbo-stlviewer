"""TO-DO: Write a description of what this XBlock is."""

import pkg_resources
from web_fragments.fragment import Fragment
from xblock.core import XBlock
from xblock.fields import String, Scope


class StlViewerXBlock(XBlock):
    """
    TO-DO: document what your XBlock does.
    """
    display_name = String(
        display_name="Display Name",
        default="Robbo STLViewer",
        scope=Scope.settings
    )

    def resource_string(self, path):
        """Handy helper for getting resources from our kit."""
        data = pkg_resources.resource_string(__name__, path)
        return data.decode("utf8")

    # TO-DO: change this view to display your data your own way.
    def student_view(self, context=None):
        """
        The primary view of the StlViewerXBlock, shown to students
        when viewing courses.
        """
        html = self.resource_string("static/student_view/html/stl_viewer.html")
        frag = Fragment(html.format(self=self))
        frag.add_css(self.resource_string("static/student_view/css/2.11829350.chunk.css"))
        frag.add_css(self.resource_string("static/student_view/css/main.20a699fe.chunk.css"))
        frag.add_css(self.resource_string("static/student_view/css/stl_viewer.css"))
        frag.add_javascript(self.resource_string("static/student_view/js/2.f59e92bd.chunk.js"))
        frag.add_javascript(self.resource_string("static/student_view/js/main.5dc7a137.chunk.js"))
        frag.add_javascript(self.resource_string("static/student_view/js/runtime-main.505f1a6e.js"))
        frag.add_javascript(self.resource_string("static/student_view/js/stl_viewer.js"))
        frag.initialize_js('StlViewerXBlock')
        return frag

    def studio_view(self, context=None):
        """
        The primary view of the TestXBlock, shown to students
        when viewing courses.
        """
        html = self.resource_string("static/studio_view/html/index.html")
        frag = Fragment(html.format(self=self))
        frag.add_css(self.resource_string("static/studio_view/css/2.11829350.chunk.css"))
        frag.add_css(self.resource_string("static/studio_view/css/main.fced7761.chunk.css"))
        frag.add_css(self.resource_string("static/studio_view/css/index.css"))
        frag.add_javascript(self.resource_string("static/studio_view/js/2.ca65bfc3.chunk.js"))
        frag.add_javascript(self.resource_string("static/studio_view/js/main.06cfa716.chunk.js"))
        frag.add_javascript(self.resource_string("static/studio_view/js/runtime-main.aff37787.js"))
        frag.add_javascript(self.resource_string("static/studio_view/js/index.js"))
        frag.initialize_js('RobboSTLViewerXBlockStudio')
        return frag

    @XBlock.json_handler
    def update_component_name(self, data, suffix=''):
        self.display_name = data['displayName']
        return {"data": "ok"}

    # TO-DO: change this to create the scenarios you'd like to see in the
    # workbench while developing your XBlock.
    @staticmethod
    def workbench_scenarios():
        """A canned scenario for display in the workbench."""
        return [
            ("StlViewerXBlock",
             """<stl_viewer/>
             """),
            ("Multiple StlViewerXBlock",
             """<vertical_demo>
                <stl_viewer/>
                <stl_viewer/>
                <stl_viewer/>
                </vertical_demo>
             """),
        ]
