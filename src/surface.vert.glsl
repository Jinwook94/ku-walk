attribute vec3 pigment;
attribute vec2 textureMeters;
attribute vec2 detail;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vPigment;
varying vec2 vMeters;
varying vec2 vDetail;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vPosition = world.xyz;
  vNormal = mat3(modelMatrix) * normal;
  vPigment = pigment;
  vMeters = textureMeters;
  vDetail = detail;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
