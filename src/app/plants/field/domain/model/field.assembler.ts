import { Field } from './field.entity'; // Asegúrate que el import sea correcto

export class FieldAssembler {

  /**
   * Convierte un recurso de datos crudos a una instancia de Task.
   */
  public static toEntityFromResource(resource: any): Field {
    const field = new Field();
    field.id = resource.id;
    field.name = resource.name;
    field.days = resource.days;
    field.image_url = resource.image_url;
    field.status = resource.status;
    return field;
  }

  /**
   * CORREGIDO: Convierte un array de recursos directamente a un array de Tasks.
   * Ya no espera un objeto contenedor.
   */
  public static toEntitiesFromResponse(response: any[]): Field[] { // Recibe un array directamente
    // Mapea el array 'response' directamente
    return response.map(resource => this.toEntityFromResource(resource));
  }
}
