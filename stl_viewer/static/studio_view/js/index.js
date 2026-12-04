function RobboSTLViewerXBlockStudio(runtime, element) {
    const handlerUrl = runtime.handlerUrl(element, 'update_component_name');

    function updateComponentName(name) {
        $.ajax({
            type: "POST",
            url: handlerUrl,
            data: JSON.stringify({"displayName": name}),
            success: startRobboSTLViewerEditor($(element).children('.robbo_stlviewer--studio')[0], (name) => updateComponentName(name), true)
        });
    }

    Promise.resolve().then(() => startRobboSTLViewerEditor($(element).children('.robbo_stlviewer--studio')[0], (name) => updateComponentName(name), false));
}