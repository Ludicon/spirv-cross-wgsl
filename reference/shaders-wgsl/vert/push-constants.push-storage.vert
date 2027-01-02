struct PushConstants
{
    offset : vec3f,
    scale : f32,
    weights : array<f32, 3>,
}

@group(0) @binding(0) var<storage, read> _25 : PushConstants;

var<private> gl_Position : vec4f;
var<private> position : vec4f;

fn vert_main()
{
    gl_Position = vec4f(((position.xyz * _25.scale) * ((_25.weights[0] + _25.weights[1]) + _25.weights[2])) + _25.offset, 1.0f);
}

struct SPIRV_Cross_Input
{
    @location(0) position : vec4f,
}

struct SPIRV_Cross_Output
{
    @builtin(position) gl_Position : vec4f,
}

@vertex
fn main(stage_input : SPIRV_Cross_Input) -> SPIRV_Cross_Output
{
    position = stage_input.position;
    vert_main();
    var stage_output : SPIRV_Cross_Output;
    stage_output.gl_Position = gl_Position;
    return stage_output;
}
