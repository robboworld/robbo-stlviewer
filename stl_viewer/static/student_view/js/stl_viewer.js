/* Javascript for StlViewerXBlock. */
function StlViewerXBlock(runtime, element) {
    $(function ($) {
         startSTLViewer($(element).children('.stl-viewer-robbo')[0])
    });
}
