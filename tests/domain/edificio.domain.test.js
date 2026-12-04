'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { EdificioModel } = require('../../src/domain/models/EdificioModel');
const {
  EdificioId,
  EdificioNombre,
  EdificioMetrosCuadrados,
  EdificioAltura,
  EdificioNumPisos,
  EdificioNumApartamentos,
  EdificioNumOficinas,
  EdificioNombreParqueadero,
  EdificioNumPiscinas,
  EdificioUbicacion,
  EdificioValorAdministracion,
} = require('../../src/domain/value-objects/edificio');
const {
  InvalidEdificioIdException,
  InvalidEdificioFieldException,
} = require('../../src/domain/exceptions/EdificioExceptions');

function buildValidProps(overrides = {}) {
  return {
    id: new EdificioId('edf-001'),
    nombre: new EdificioNombre('Torre Empresarial Bocagrande'),
    metrosCuadrados: new EdificioMetrosCuadrados(4500.5),
    altura: new EdificioAltura(60.0),
    numPisos: new EdificioNumPisos(20),
    numApartamentos: new EdificioNumApartamentos(40),
    numOficinas: new EdificioNumOficinas(10),
    nombreParqueadero: new EdificioNombreParqueadero('Parqueadero Subterraneo Norte'),
    numPiscinas: new EdificioNumPiscinas(2),
    ubicacion: new EdificioUbicacion('Colombia', 'Bolivar', 'Cartagena'),
    tieneAscensor: true,
    valorAdministracion: new EdificioValorAdministracion(580000.0),
    tieneZonaSocial: true,
    ...overrides,
  };
}

test('EdificioModel crea una instancia valida y calcula totalUnidades y alturaPorPiso', () => {
  const edificio = EdificioModel.create(buildValidProps());
  assert.equal(edificio.id.value, 'edf-001');
  assert.equal(edificio.nombre.value, 'Torre Empresarial Bocagrande');
  assert.equal(edificio.totalUnidades(), 50);
  assert.equal(edificio.alturaPorPiso(), 3);
  assert.equal(edificio.ubicacion.toString(), 'Cartagena, Bolivar, Colombia');
});

test('EdificioModel rechaza un edificio sin apartamentos ni oficinas (regla de unidades > 0)', () => {
  assert.throws(
    () =>
      EdificioModel.create(
        buildValidProps({
          numApartamentos: new EdificioNumApartamentos(0),
          numOficinas: new EdificioNumOficinas(0),
        })
      ),
    InvalidEdificioFieldException
  );
});

test('EdificioModel rechaza altura inconsistente con numero de pisos (< 2.0 m/piso)', () => {
  assert.throws(
    () =>
      EdificioModel.create(
        buildValidProps({
          altura: new EdificioAltura(15),
          numPisos: new EdificioNumPisos(10),
        })
      ),
    InvalidEdificioFieldException
  );
});

test('Value Objects de Edificio validan rangos y formatos', () => {
  assert.throws(() => new EdificioId('   '), InvalidEdificioIdException);
  assert.throws(() => new EdificioNombre('AB'), InvalidEdificioFieldException);
  assert.throws(() => new EdificioMetrosCuadrados(0), InvalidEdificioFieldException);
  assert.throws(() => new EdificioNumPisos(0), InvalidEdificioFieldException);
  assert.throws(() => new EdificioValorAdministracion(-10), InvalidEdificioFieldException);
});
