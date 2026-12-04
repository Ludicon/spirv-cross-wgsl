var<private> v : vec4f;
var<private> gl_VertexIndex : i32;
var<private> gl_BaseVertexARB : i32;
var<private> gl_InstanceIndex : i32;
var<private> gl_BaseInstanceARB : i32;
var<private> gl_Position : vec4f;

fn vert_main()
{
    v = vec4f(f32(gl_VertexIndex - gl_BaseVertexARB), f32(gl_InstanceIndex - gl_BaseInstanceARB), f32(gl_BaseVertexARB), f32(gl_BaseInstanceARB));
    gl_Position = vec4f(0.0f);
}

struct SPIRV_Cross_Input
{
    @builtin(vertex_index) gl_VertexIndex : u32,
    @builtin(instance_index) gl_InstanceIndex : u32,
}

struct SPIRV_Cross_Output
{
    @location(0) v : vec4f,
    @builtin(position) gl_Position : vec4f,
}

@vertex
fn main(stage_input : SPIRV_Cross_Input) -> SPIRV_Cross_Output
{
    gl_VertexIndex = i32(stage_input.gl_VertexIndex);
    gl_InstanceIndex = i32(stage_input.gl_InstanceIndex);
    vert_main();
    var stage_output : SPIRV_Cross_Output;
    stage_output.v = v;
    stage_output.gl_Position = gl_Position;
    return stage_output;
}
