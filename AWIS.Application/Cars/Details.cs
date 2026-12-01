using AWIS.Application.Cars.DTOs;
using AWIS.Application.Cars.Mappers;
using AWIS.Infrastructure;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace AWIS.Application.Cars;

public class Details
{
    public class Query : IRequest<CarDto?>
    {
        public Guid Id { get; set; }
    }

    public class Handler : IRequestHandler<Query, CarDto?>
    {
        private readonly DataContext _context;

        public Handler(DataContext context)
        {
            _context = context;
        }

        public async Task<CarDto?> Handle(
            Query request,
            CancellationToken cancellationToken)
        {
            var car = await _context.Cars
                .AsNoTracking()
                .Include(c => c.Photos)
                .Include(c => c.Features)
                .FirstOrDefaultAsync(x => x.Id == request.Id, cancellationToken);

            return car is null ? null : CarMapper.ToDto(car);
        }
    }
}
