import bpy
import os

# 1. Reset Blender to a clean scene
bpy.ops.wm.read_factory_settings(use_empty=True)

glb_file = os.path.abspath('blender/export_live/JMF_Nightclub_Live_Full.glb')
blend_out = os.path.abspath('blender/JMF_Nightclub_Full_Scene.blend')
ue5_out_dir = os.path.abspath('blender/export_ue5')
os.makedirs(ue5_out_dir, exist_ok=True)

print(f"📥 Importing GLB from: {glb_file}")
bpy.ops.import_scene.gltf(filepath=glb_file)

# 2. Inspect root collections and groups
print("--- IMPORTED SCENE SUMMARY ---")
print(f"Total Objects: {len(bpy.data.objects)}")
print(f"Total Materials: {len(bpy.data.materials)}")

# 3. Create or organize collections based on groups
collection_map = {
    '01_Club_Architecture_and_Skyline': None,
    '02_DJ_Booth_and_Pioneer_Gear': None,
    '03_Dancefloor_and_Dancers': None,
    '04_Bar_Lounge_and_Bartender': None,
    '05_Sound_System_and_Subwoofers': None,
    '06_Lighting_Trusses_and_Lasers': None
}

for col_name in collection_map.keys():
    if col_name not in bpy.data.collections:
        col = bpy.data.collections.new(col_name)
        bpy.context.scene.collection.children.link(col)
        collection_map[col_name] = col
    else:
        collection_map[col_name] = bpy.data.collections[col_name]

# Helper to assign children recursively
def assign_to_collection(obj, target_col):
    for col in obj.users_collection:
        col.objects.unlink(obj)
    if obj.name not in target_col.objects:
        target_col.objects.link(obj)
    for child in obj.children:
        assign_to_collection(child, target_col)

for root_obj in [o for o in bpy.data.objects if o.parent is None]:
    for col_key in collection_map.keys():
        if col_key.lower() in root_obj.name.lower() or root_obj.name.startswith(col_key[:2]):
            assign_to_collection(root_obj, collection_map[col_key])
            break

# 4. Add Cinematic Cameras if missing
if not bpy.data.cameras:
    cam_data = bpy.data.cameras.new(name='DJ_POV_Camera')
    cam_obj = bpy.data.objects.new('DJ_POV_Camera', cam_data)
    cam_obj.location = (0, -0.65, 1.38)
    cam_obj.rotation_euler = (1.57, 0, 0)
    bpy.context.scene.collection.objects.link(cam_obj)
    
    cam_data_wide = bpy.data.cameras.new(name='Club_Wide_Camera')
    cam_obj_wide = bpy.data.objects.new('Club_Wide_Camera', cam_data_wide)
    cam_obj_wide.location = (0, 8.6, 2.8)
    cam_obj_wide.rotation_euler = (1.4, 0, 3.14)
    bpy.context.scene.collection.objects.link(cam_obj_wide)
    bpy.context.scene.camera = cam_obj_wide

# 5. Enhance Emissive and Reflective Materials for EEVEE Next & Cycles
for mat in bpy.data.materials:
    if mat.use_nodes:
        bsdf = mat.node_tree.nodes.get('Principled BSDF')
        if bsdf:
            # Check if material is neon
            mat_name = mat.name.lower()
            if 'neon' in mat_name or 'glow' in mat_name or 'led' in mat_name:
                if 'Emissive Strength' in bsdf.inputs and bsdf.inputs['Emissive Strength'].default_value < 5.0:
                    bsdf.inputs['Emissive Strength'].default_value = 15.0
            elif 'floor' in mat_name or 'tile' in mat_name:
                if 'Roughness' in bsdf.inputs:
                    bsdf.inputs['Roughness'].default_value = 0.15
                if 'Metallic' in bsdf.inputs:
                    bsdf.inputs['Metallic'].default_value = 0.85

# 6. Save updated Master Blender File
bpy.ops.wm.save_as_mainfile(filepath=blend_out)
print(f"💾 Successfully saved updated Master Blender File: {blend_out}")

# 7. Export Full FBX for UE5
fbx_full = os.path.join(ue5_out_dir, 'JMF_Club_Full.fbx')
bpy.ops.export_scene.fbx(
    filepath=fbx_full,
    use_selection=False,
    apply_scale_options='FBX_SCALE_ALL',
    axis_forward='-Z',
    axis_up='Y'
)
print(f"🚀 Exported Full FBX for UE5: {fbx_full}")

# 8. Export Modular FBXs for UE5
for col_name, col in collection_map.items():
    if col and col.all_objects:
        bpy.ops.object.select_all(action='DESELECT')
        for obj in col.all_objects:
            obj.select_set(True)
        if bpy.context.selected_objects:
            mod_fbx = os.path.join(ue5_out_dir, f"{col_name}.fbx")
            bpy.ops.export_scene.fbx(
                filepath=mod_fbx,
                use_selection=True,
                apply_scale_options='FBX_SCALE_ALL',
                axis_forward='-Z',
                axis_up='Y'
            )
            print(f"🚀 Exported Modular FBX: {mod_fbx}")

print("✨ ALL EXPORTS COMPLETED!")
