; SPIR-V
; Version: 1.0
; Generator: Khronos Glslang Reference Front End; 11
; Bound: 42
; Schema: 0
               OpCapability Shader
          %1 = OpExtInstImport "GLSL.std.450"
               OpMemoryModel Logical GLSL450
               OpEntryPoint Fragment %main "main" %k %uv %o
               OpExecutionMode %main OriginUpperLeft
               OpSource GLSL 450
               OpName %main "main"
               OpName %k "k"
               OpName %t "t"
               OpName %uv "uv"
               OpName %o "o"
               OpDecorate %k Flat
               OpDecorate %k Location 1
               OpDecorate %t Binding 0
               OpDecorate %t DescriptorSet 0
               OpDecorate %uv Location 0
               OpDecorate %o Location 0
       %void = OpTypeVoid
          %3 = OpTypeFunction %void
       %bool = OpTypeBool
        %int = OpTypeInt 32 1
%_ptr_Input_int = OpTypePointer Input %int
          %k = OpVariable %_ptr_Input_int Input
      %int_0 = OpConstant %int 0
      %float = OpTypeFloat 32
         %17 = OpTypeImage %float 2D 0 0 0 1 Unknown
         %18 = OpTypeSampledImage %17
%_ptr_UniformConstant_18 = OpTypePointer UniformConstant %18
          %t = OpVariable %_ptr_UniformConstant_18 UniformConstant
    %v2float = OpTypeVector %float 2
%_ptr_Input_v2float = OpTypePointer Input %v2float
         %uv = OpVariable %_ptr_Input_v2float Input
    %v4float = OpTypeVector %float 4
  %float_0_5 = OpConstant %float 0.5
%_ptr_Output_v4float = OpTypePointer Output %v4float
          %o = OpVariable %_ptr_Output_v4float Output
    %float_0 = OpConstant %float 0
    %float_1 = OpConstant %float 1
       %main = OpFunction %void None %3
          %5 = OpLabel
         %12 = OpLoad %int %k
         %14 = OpINotEqual %bool %12 %int_0
         %21 = OpLoad %18 %t
         %25 = OpLoad %v2float %uv
         %27 = OpImageSampleImplicitLod %v4float %21 %25
         %30 = OpCompositeExtract %float %27 0
         %32 = OpFOrdGreaterThan %bool %30 %float_0_5
         %37 = OpLogicalAnd %bool %14 %32
         %40 = OpSelect %float %37 %float_1 %float_0
         %41 = OpCompositeConstruct %v4float %40 %40 %40 %40
               OpStore %o %41
               OpReturn
               OpFunctionEnd
