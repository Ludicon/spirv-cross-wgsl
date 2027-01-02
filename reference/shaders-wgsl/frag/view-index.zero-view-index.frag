var<private> FragColor : vec4f;
var<private> gl_ViewIndex : i32;

fn frag_main()
{
    FragColor = vec4f(f32(gl_ViewIndex));
}

struct SPIRV_Cross_Output
{
    @location(0) FragColor : vec4f,
}

@fragment
fn main() -> SPIRV_Cross_Output
{
    frag_main();
    var stage_output : SPIRV_Cross_Output;
    stage_output.FragColor = FragColor;
    return stage_output;
}
