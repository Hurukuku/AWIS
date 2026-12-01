using AWIS.Application.Cars.DTOs;
using AWIS.Infrastructure;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace AWIS.Application.Cars;

public class GetFeaturesList
{
    public class Query : IRequest<List<FeatureDto>> { }

    public class Handler : IRequestHandler<Query, List<FeatureDto>>
    {
        private readonly DataContext _context;

        public Handler(DataContext context)
        {
            _context = context;
        }

        public async Task<List<FeatureDto>> Handle(
            Query request,
            CancellationToken cancellationToken)
        {
            return await _context.Features
                .AsNoTracking()
                .OrderBy(feature => feature.Name)
                .Select(feature => new FeatureDto(feature.Id, feature.Name))
                .ToListAsync(cancellationToken);
        }
    }
}
