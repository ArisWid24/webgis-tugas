var wms_layers = [];


        var lyr_ESRIGraydark_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (dark)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_WilayahJaktim_1 = new ol.format.GeoJSON();
var features_WilayahJaktim_1 = format_WilayahJaktim_1.readFeatures(json_WilayahJaktim_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahJaktim_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahJaktim_1.addFeatures(features_WilayahJaktim_1);
var lyr_WilayahJaktim_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahJaktim_1, 
                style: style_WilayahJaktim_1,
                popuplayertitle: 'Wilayah Jaktim',
                interactive: false,
                title: '<img src="styles/legend/WilayahJaktim_1.png" /> Wilayah Jaktim'
            });
var format_JalanJAKTIM_2 = new ol.format.GeoJSON();
var features_JalanJAKTIM_2 = format_JalanJAKTIM_2.readFeatures(json_JalanJAKTIM_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanJAKTIM_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanJAKTIM_2.addFeatures(features_JalanJAKTIM_2);
var lyr_JalanJAKTIM_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanJAKTIM_2, 
                style: style_JalanJAKTIM_2,
                popuplayertitle: 'Jalan JAKTIM',
                interactive: false,
                title: '<img src="styles/legend/JalanJAKTIM_2.png" /> Jalan JAKTIM'
            });
var format_PosDamkar_3 = new ol.format.GeoJSON();
var features_PosDamkar_3 = format_PosDamkar_3.readFeatures(json_PosDamkar_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PosDamkar_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PosDamkar_3.addFeatures(features_PosDamkar_3);
var lyr_PosDamkar_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PosDamkar_3, 
                style: style_PosDamkar_3,
                popuplayertitle: 'Pos Damkar',
                interactive: true,
                title: '<img src="styles/legend/PosDamkar_3.png" /> Pos Damkar'
            });

lyr_ESRIGraydark_0.setVisible(true);lyr_WilayahJaktim_1.setVisible(true);lyr_JalanJAKTIM_2.setVisible(true);lyr_PosDamkar_3.setVisible(true);
var layersList = [lyr_ESRIGraydark_0,lyr_WilayahJaktim_1,lyr_JalanJAKTIM_2,lyr_PosDamkar_3];
lyr_WilayahJaktim_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_JalanJAKTIM_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMA_JALAN': 'NAMA_JALAN', 'LEBAR_JALA': 'LEBAR_JALA', 'KELAS_JALA': 'KELAS_JALA', 'KETERANGAN': 'KETERANGAN', 'LEVEL_JALA': 'LEVEL_JALA', 'SHAPE.LEN': 'SHAPE.LEN', });
lyr_PosDamkar_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NO': 'NO', 'WADMKK': 'WADMKK', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'NAMBANG': 'NAMBANG', 'JENIS': 'JENIS', 'ST_POS': 'ST_POS', 'ST_BGN': 'ST_BGN', 'ST_TNH': 'ST_TNH', 'ALAMAT_': 'ALAMAT_', 'LAT': 'LAT', 'LONG_': 'LONG_', });
lyr_WilayahJaktim_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'luas': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_JalanJAKTIM_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMA_JALAN': 'TextEdit', 'LEBAR_JALA': 'TextEdit', 'KELAS_JALA': 'TextEdit', 'KETERANGAN': 'TextEdit', 'LEVEL_JALA': 'TextEdit', 'SHAPE.LEN': 'TextEdit', });
lyr_PosDamkar_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NO': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'NAMBANG': 'TextEdit', 'JENIS': 'TextEdit', 'ST_POS': 'TextEdit', 'ST_BGN': 'TextEdit', 'ST_TNH': 'TextEdit', 'ALAMAT_': 'TextEdit', 'LAT': 'TextEdit', 'LONG_': 'TextEdit', });
lyr_WilayahJaktim_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_JalanJAKTIM_2.set('fieldLabels', {'OBJECTID': 'no label', 'NAMA_JALAN': 'no label', 'LEBAR_JALA': 'no label', 'KELAS_JALA': 'no label', 'KETERANGAN': 'no label', 'LEVEL_JALA': 'no label', 'SHAPE.LEN': 'no label', });
lyr_PosDamkar_3.set('fieldLabels', {'OBJECTID': 'no label', 'NO': 'no label', 'WADMKK': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'NAMBANG': 'inline label - visible with data', 'JENIS': 'inline label - visible with data', 'ST_POS': 'inline label - visible with data', 'ST_BGN': 'no label', 'ST_TNH': 'no label', 'ALAMAT_': 'no label', 'LAT': 'no label', 'LONG_': 'no label', });
lyr_PosDamkar_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});